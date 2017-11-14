use Win32::Clipboard;
$CLIP = Win32::Clipboard();

#print "Clipboard contains: ", $CLIP->Get(), "\n";
# [[a]]
#$CLIP->Set("some text to copy into the clipboard");
while(1) {
	$text=$CLIP->Get();
	if ($text=~/Converted from Tonyu2 non-md document/) {
		@lines=split "\n",$text;
		@buf=();
		for (@lines) {
			s/\[\[\@cfrag (([^\]]|\][^\]])+)\]\]/`$1`/g;
			s/^-+/(" " x (length($&)-1))."- "/ge;
			s/^\*+/"#" x length($&)." "/ge;
			s/\[\[\@arg (([^\]]|\][^\]])+)\]\]/*$1*/g;
			s/\[\[([^\]]+)\]\]/&link($1)/ge;
			if (/^<<code/) {
				$code=1;push @buf,"~~~JS";
			} elsif (/^>>/) {
				$code=0;push @buf,"~~~";
			} else {
				#if ($code) {  $_="\t$_"; }
				push @buf,$_;
			}
		}
		$CLIP->Set(join "\n",@buf);
		print"Converted!\n";
	}
	$CLIP->WaitForChange();
}

#$CLIP->Empty();

#$CLIP->WaitForChange();
#print "Clipboard has changed!\n";
#$CLIP->Get();

sub link {
	my $n=shift;
	($label,$to)=split(">",$n);
	$to=$label unless $to;
	return "[$label]($to)";
}

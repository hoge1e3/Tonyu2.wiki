use strict;
use Encode qw(encode decode);

sub cont {
    my $f=shift;
    open IN ,$f;
    my @r=<IN>;
    close IN;
    my $r=join "",@r;
    decode("utf-8",$r);
}
sub out {
    print encode("Shift_JIS", $_[0]);
}
sub pick {
    my ($name, $t)=@_;
    return if ($t=~/^http/);
    $t=~s/#.*//;
    my $t_sjis=encode("Shift_JIS",$t);
    unless (-e "$t_sjis.md") {
       &out("Not found: $t from $name\n");
    }
}
my @mds=glob("*.md");

for my $md (@mds) {
    my $c=&cont($md);
    my $name=$md;
    $name=~s/\.md$//;
    $name=decode("Shift_JIS",$name);
    $c =~ s/\[([^\]]*)]\(([^\)]*)\)/&pick($name, $2)/ge;
}
